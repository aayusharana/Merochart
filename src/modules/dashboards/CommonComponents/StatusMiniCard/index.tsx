import { Typography } from "antd";

import AppCard from "@crema/components/AppCard";
import { Fonts } from "@crema/constants/AppEnums";
import { getAssetsUrl } from "@crema/helpers/UrlHelper";
import { PortfolioDataType } from "@crema/types/models/dashboards/CRM";

import {
  StyledDurationWrapper,
  StyledFlexContainer,
  StyledFlexSuccessContainer,
  StyledFlexWrapper,
  StyledIconWrapper,
  StyledTitleWrapper,
  StyledToggleContainer,
} from "../index.styled";
import MiniPieChart from "../../InvestorOverview/RadarChart/MiniPieChart";

type Props = {
  data: PortfolioDataType & { chartValue?: number };
};

const StatusMiniCard = ({ data }: Props) => {
  return (
    <AppCard className="card-hover no-card-space">
      <StyledFlexWrapper>
        <StyledFlexContainer>
          <StyledIconWrapper
            style={{
              color: data.color,
              backgroundColor: data.color + "22",
            }}
          >
            {data?.icon ? (
              data.icon
            ) : data?.iconImg ? (
              <img src={getAssetsUrl(data.iconImg)} alt="icon" />
            ) : null}
          </StyledIconWrapper>
          <div style={{ marginRight: 2, overflow: "hidden" }}>
            <Typography.Title level={5}>{data?.value}</Typography.Title>
            <StyledTitleWrapper>{data?.label}</StyledTitleWrapper>
          </div>
        </StyledFlexContainer>
         
         {data.chartValue !== undefined && (
          <div style={{ width: 60, height: 60 }}>
            <MiniPieChart value={data.chartValue} />
          </div>
        )}

        <StyledToggleContainer>
          <StyledFlexSuccessContainer>
            {!data?.hidePercent && data?.percentageChange && (
              <span style={{ marginRight: 4 }}>
                <img
                  src={
                    data?.percentageChange > 0
                      ? "/assets/images/dashboard/up-arrow.svg"
                      : "/assets/images/dashboard/down-arrow.svg"
                  }
                  alt="up-icon"
                />
              </span>
            )}
            {data?.percentageChange && (
              <span
                style={{
                  marginLeft: 1,
                  fontSize: 14,
                  fontWeight: Fonts.BOLD,
                  color: data.percentageChange > 0 ? "#11C15B" : "#F04F47",
                }}
              >
                <>
                  {data.percentageChange > 0 ? "+" : ""}
                  {data.percentageChange}%
                </>
              </span>
            )}
          </StyledFlexSuccessContainer>
          <StyledDurationWrapper>
            <span>{data?.duration}</span>
          </StyledDurationWrapper>
        </StyledToggleContainer>
      </StyledFlexWrapper>
    </AppCard>
  );
};

export default StatusMiniCard;
